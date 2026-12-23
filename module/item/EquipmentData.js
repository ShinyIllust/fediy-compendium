const {
    HTMLField, SchemaField, NumberField, StringField, BooleanField
} = foundry.data.fields;

export default class EquipmentData extends foundry.abstract.TypeDataModel {
    static defineSchema() {
        return {
            worth: new NumberField({ required: true, initial: 0 }),
            rank: new NumberField({ required: true, initial: 0 }),
            effect: new HTMLField({ required: true, initial: "" }),
        };

    }
}