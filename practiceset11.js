//create a JS class to create a complex number.Create a constructor to set the real and complex part
// class complex{
//     constructor(real,imaginary){
//         this.real=real
//         this.imaginary=imaginary
//     }
//     add(num){
//         this.real= this.real + num.real
//         this.imaginary= this.imaginary+num.imaginary 
//     }

//     get real(){
//         return this._real
//     }
//     get imaginary(){
//         return this._imaginary
//     }

//     set imaginary(newImaginary){
//         this._imaginary = newImaginary
//     }
//     set real(newreal){
//         this._real = newreal
//     }

// }

// let a = new complex(2,4)
// console.log(a.real,a.imaginary)
// a.real=10
// a.imaginary=10
// let b = new complex(6,2)
// a.add(b)
// console.log(`${a.real}+${a.imaginary}i`)


//create  a class Student from a class Human override a method and see changes 
class Human{
    constructor(name,favfood){
        this.name=name
        this.favfood=favfood
    }
    walk(){
        console.log(this.name+`is walking`)
    }
    fav(){
        console.log(`${this.favfood} is favourite food`)
    }
}

class Student extends Human{
    walk(){
        console.log(this.name+` Student is walking`)
    }
}

let o = new Student("Rishu","Chicken")
o.walk()
o.fav()

console.log(o instanceof Human)
