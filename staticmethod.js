class Animal{
    constructor(name){
        this.name=name
    }
    walk(){
        alert("Animal "+Animal.captalize(this.name)+" is walking")
    }
    static captalize(name){
    return name.charAt(0).toUpperCase() + name.substr(1,name.length)
    }
}

j=new Animal("jack")
j.walk()