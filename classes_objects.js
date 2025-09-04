class RailwayForm{
    submit(){
        alert(this.name+": Form submitted for train number: "+this.trainno)
    }
    cancel(){
        alert(this.name+": Form cancelled: "+this.trainno)
    }
    fill(givenname,trainno){
        this.name=givenname
        this.trainno=trainno
    }
}

let rishu = new RailwayForm()

rishu.fill("Rishu",12571)
rishu.submit()



let vaishu = new RailwayForm()
let vaishu1 = new RailwayForm()
vaishu.fill("Vaishnavi",12572)
vaishu1.fill("Vaishnavi",12573)
vaishu.submit()
vaishu1.submit()
vaishu1.cancel()   