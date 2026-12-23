const {
    HTMLField, SchemaField, NumberField, StringField, BooleanField
} = foundry.data.fields;

export default class ConsumableData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            type: new StringField({ required: true, initial: ""}),
            uses: new SchemaField({
                value: new NumberField({ required: true, integer: true, initial: 0 }),
                min: new NumberField({ required: true, integer: true, initial: 0 }),
                max: new NumberField({ required: true, integer: true, initial: 0 })
            }),
            worth: new NumberField({ required: true, initial: 0 }),
            rank: new NumberField({ required: true, initial: 0 }),
            effect: new HTMLField({ required: false, initial: "" }),
        };

    }
}