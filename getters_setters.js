class Animal{
    constructor(name){
        this._name=name
    }
    fly(){
        console.log("Mai ud sakta hun")
    }
    get name(){
        return this ._name
    }
    set name(newName){
        this ._name = newName
    }
}

class Rabbit extends Animal{
    eatCarrot(){
        console.log("Eating carrot")
    }

}

let a =new Rabbit("Parrot")
a.fly()
a.name="Jack"
console.log(a.name)

console.log(a instanceof Animal)
console.log(a instanceof Rabbit)