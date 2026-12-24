
export default class Unit extends Actor {

  prepareDerivedData() {
    super.prepareDerivedData();

    const data = this.system;

    data.evasion = 100 + (data.speed * 3);
    data.criticalAvoid = 100 + data.luck;
    data.staffResistance = data.speed + data.resistance;
    data.lp.max = Math.floor(data.luck / 3);
  }
}