const {
    HTMLField, SchemaField, NumberField, StringField, BooleanField, ArrayField
} = foundry.data.fields;

export default class UnitData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            level: new NumberField({ required: true, min: 1, initial: 1 }),
            class: new StringField({ required: true, initial: "" }),
            exp: new SchemaField({
                value: new NumberField({ required: true, min: 0, initial: 0 }),
                min: new NumberField({ required: true, min: 0, initial: 0 }),
                max: new NumberField({ required: true, min: 0, initial: 100 })
            }),
            lp: new SchemaField({
                value: new NumberField({ required: true, min: 0, initial: 0 }),
                min: new NumberField({ required: true, min: 0, initial: 0 }),
                max: new NumberField({ required: true, min: 0, initial: 0 })
            }),
            hp: new SchemaField({
                value: new NumberField({ required: true, min: 0, initial: 0 }),
                min: new NumberField({ required: true, min: 0, initial: 0 }),
                max: new NumberField({ required: true, min: 0, initial: 0 })
            }),
            strength: new NumberField({ required: true, min: 0, initial: 0 }),
            magic: new NumberField({ required: true, min: 0, initial: 0 }),
            skill: new NumberField({ required: true, min: 0, initial: 0 }),
            speed: new NumberField({ required: true, min: 0, initial: 0 }),
            luck: new NumberField({ required: true, min: 0, initial: 0 }),
            defense: new NumberField({ required: true, min: 0, initial: 0 }),
            resistance: new NumberField({ required: true, min: 0, initial: 0 }),
            movement: new NumberField({ required: true, min: 0, initial: 5 }),
            hpgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            strengthgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            magicgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            skillgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            speedgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            luckgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            defensegrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            resistancegrowth: new NumberField({ required: true, min: 0, max: 200, initial: 0 }),
            movementgrowth: new NumberField({ required: true, min: 0, max: 200, initial: 1 }),
            promoted: new NumberField({ required: true, min: 0, max: 2, initial: 0 }),
            types: new ArrayField(new BooleanField({
                initial: false
            }),
                {
                    required: true,
                    min: 7,
                    initial: [false, false, false, false, false, false, false]
                }),
        };

    }
}