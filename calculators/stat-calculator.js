export function calculate(state) {

    const hpCap = state.level > 40 ? 90 : state.level > 20 ? 70 : 50;
    const statCap = state.level > 40 ? 40 : state.level > 20 ? 30 : 20;

    const cls = CONFIG.fediy.classes[state.class];
    
    let promotionbonus = state.level > 40 ? 4 : state.level > 20 ? 2 : 0;
    
    if(cls.system.spriteid > 43){
        promotionbonus = state.level > 40 ? 2 : 0;
    }

    const hpgrowth = 20 + (cls.system.hp * 2.5);
    const strengthgrowth = 10 + (cls.system.strength * 5);
    const magicgrowth = 10 + (cls.system.magic * 5);
    const skillgrowth = 10 + (cls.system.skill * 5);
    const speedgrowth = 10 + (cls.system.speed * 5);
    const luckgrowth = 10 + (cls.system.luck * 5);
    const defensegrowth = 10 + (cls.system.defense * 5);
    const resistancegrowth = 10 + (cls.system.resistance * 5);

    const hp = Math.min(hpCap, (cls.system.hp + Math.floor((hpgrowth / 100) * state.level) + state.bonus.hp) + (promotionbonus * 2));
    const strength = Math.min(statCap, (cls.system.strength + Math.floor((strengthgrowth / 100) * state.level) + state.bonus.strength) + promotionbonus);
    const magic = Math.min(statCap, (cls.system.magic + Math.floor((magicgrowth / 100) * state.level) + state.bonus.magic) + promotionbonus);
    const skill = Math.min(statCap, (cls.system.skill + Math.floor((skillgrowth / 100) * state.level) + state.bonus.skill) + promotionbonus);
    const speed = Math.min(statCap, (cls.system.speed + Math.floor((speedgrowth / 100) * state.level) + state.bonus.speed) + promotionbonus);
    const luck = Math.min(statCap, (cls.system.luck + Math.floor((luckgrowth / 100) * state.level) + state.bonus.luck) + promotionbonus);
    const defense = Math.min(statCap, (cls.system.defense + Math.floor((defensegrowth / 100) * state.level) + state.bonus.defense) + promotionbonus);
    const resistance = Math.min(statCap, (cls.system.resistance + Math.floor((resistancegrowth / 100) * state.level) + state.bonus.resistance) + promotionbonus);

    return {
        id: cls.system.spriteid,
        hp: hp,
        strength: strength,
        magic: magic,
        skill: skill,
        speed: speed,
        luck: luck,
        defense: defense,
        resistance: resistance,
        movement: cls.system.movement + state.bonus.movement,
        hpgrowth: hpgrowth,
        strengthgrowth: strengthgrowth,
        magicgrowth: magicgrowth,
        skillgrowth: skillgrowth,
        speedgrowth: speedgrowth,
        luckgrowth: luckgrowth,
        defensegrowth: defensegrowth,
        resistancegrowth: resistancegrowth
    };
}

export function exportResult(state) {
    const stats = calculate(state);
    const cls = CONFIG.fediy.classes[state.class];

    return {
        name: state.name,
        type: "unit",

        system: {
            level: state.level,
            class: state.class,
            color: state.color,
            exp: {
                value: 0,
                min: 0,
                max: 100
            },
            lp: {
                value: Math.floor(stats.luck / 3),
                min: 0,
                max: Math.floor(stats.luck / 3)
            },
            hp: {
                value: stats.hp,
                min: 0,
                max: stats.hp,
            },
            strength: stats.strength,
            magic: stats.magic,
            skill: stats.skill,
            speed: stats.speed,
            luck: stats.luck,
            defense: stats.defense,
            resistance: stats.resistance,
            movement: stats.movement,
            hpgrowth: stats.hpgrowth,
            strengthgrowth: stats.strengthgrowth,
            magicgrowth: stats.magicgrowth,
            skillgrowth: stats.skillgrowth,
            speedgrowth: stats.speedgrowth,
            luckgrowth: stats.luckgrowth,
            defensegrowth: stats.defensegrowth,
            resistancegrowth: stats.resistancegrowth,
            movementgrowth: 2,
            tags: [
                ...(cls.system.tags ?? [false, false, false, false, false, false, false, false])
            ]
        },
        prototypeToken: {
            name: state.name,
            lockRotation: true,
            displayName: 30,
            actorLink: false,
            displayBars: 50,
            width: 1,
            height: 1,
            depth: 1,
            bar1: {
                attribute: "hp"
            },
            disposition: -1,
            "flags": {
                barbrawl: {
                    resourceBars: {
                        bar1: {
                            id: "bar1",
                            order: 0,
                            attribute: "hp",
                            mincolor: "#FF0000",
                            maxcolor: "#80FF00",
                            position: "bottom-inner",
                            gmVisibility: -1,
                            ownerVisibility: 50,
                            otherVisibility: 50,
                            hideFull: false,
                            hideEmpty: false,
                            hideCombat: false,
                            hideNoCombat: false,
                            hideHud: false,
                            shareHeight: false,
                            indentLeft: null,
                            indentRight: null,
                            style: "user",
                            label: "",
                            invert: false,
                            subdivisions: null,
                            subdivisionsOwner: false,
                            invertDirection: false,
                            fgImage: "",
                            bgImage: "",
                            hideBg: false,
                            opacity: null
                        }
                    },
                    replaceBars: true
                }
            },
        },
        ownership: {
            default: 3
        }
    }
}
