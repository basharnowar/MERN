class Ninja{
    constructor(name, health, speed=3, strength=3){
        this.name = name;
        this.health = health;
        this.speed = 3;
        this.strength = 3;
    }
    sayName(){
        
        console.log(` ${ this.name } `);
        
    }

    showStats() {
        this.health += 10;
        console.log(` My name is ${ this.name } and my strength is ${ this.strength }  and health is ${ this.health }`);
    }

    drinkShake() {
        this.health += 10;
    }
}

const ninja1 = new Ninja("Hyabusa", 50);
ninja1.sayName();
ninja1.showStats();
ninja1.drinkShake();



