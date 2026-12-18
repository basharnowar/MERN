class Card {
    constructor(name, cost) {
        this.name = name;
        this.cost = cost;
    }
}

class Unit extends Card {
    constructor(name, cost, power, res){
        super(name, cost);
        this.power = power;
        this.res = res;
    }

    attack(target) {
        if(target instanceof Unit && target !== this) {
            target.res -= this.power;
        }

        else {
            throw new Error ( "Target must be a unit and unit must not attack itself!" );
        }
    }
}

class Effect extends Card {
    constructor(name, cost, text, stat, magnitude){
        super(name, cost);
        this.text = text;
        this.stat = stat;
        this.magnitude = magnitude;
    }

 play(target) {
    if(target instanceof Unit) {
        // implement card text here
        if (this.stat === "res") {
            target.res += this.magnitude;
        }
        else if (this.stat === "power") {
            target.power += this.magnitude
        }
       
    } else {
        throw new Error( "Target must be a unit!" );
    }
}
}

const redBeltNinja = new Unit("Red belt Ninja", 2, 1, 6);
const blackBeltNinja = new Unit("Black belt ninja", 5, 4, 3);


const hardAlgo = new Effect("Hard Algorithm", 2, "increase target's resilience by 3", "res", +3);
const UnhandledPR = new Effect("Unhandled Promise Rejection", 1, "reduce target's resilience by 2", "res", -2); 
const PP = new Effect("Pair Programming", 3, "increase target's power by 2", "power", +2);

hardAlgo.play(redBeltNinja);
console.log(redBeltNinja);

UnhandledPR.play(redBeltNinja);
console.log(redBeltNinja);

PP.play(redBeltNinja);
redBeltNinja.attack(blackBeltNinja);
console.log(redBeltNinja);
console.log(blackBeltNinja);