class RailwayForm{
    constructor(name,trainno){
        console.log("Constructor called " +name+" "+trainno)
        this.name=name
        this.trainno=trainno
    }
    submit(){
        alert(this.name+": Form submitted for train number: "+this.trainno)
    }
    cancel(){
        alert(this.name+": Form cancelled: "+this.trainno)
    }
}
//create and fill the form for Rishu
let rishu = new RailwayForm("Rishu",12571)

// rishu.fill("Rishu",12571)
rishu.submit()


//create and fill the form for vaishnavi
let vaishu = new RailwayForm("Vaishnavi",12572)
let vaishu1 = new RailwayForm("Vaishnavi",12573)
// vaishu.fill("Vaishnavi",12572)
// vaishu1.fill("Vaishnavi",12573)
vaishu.submit()
vaishu1.submit()
vaishu1.cancel()   