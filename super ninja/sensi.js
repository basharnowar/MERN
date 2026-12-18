class Ninja{
    constructor(name, health, speed=3, strength=3){
        this.name = name;
        this.health = health;
        this.speed = 3;
        this.strength = 3;
    }

    showStats() {
        this.health += 10;
        console.log(`${ this.health }`)
    }

}

class Sensi extends Ninja {
    constructor(name){
        super(name, 200, 10, 10);
        this.wisdom = 10;
    }

    speakWisdom(){
    
        console.log(`  ${ this.name } I talk wisdom`)
    }

}

const ninja2 = new Sensi("Master Splinter");
ninja2.speakWisdom();
ninja2.showStats();





