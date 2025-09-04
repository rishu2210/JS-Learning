class RailwayForm{
    constructor(name,trainno,address){
        console.log("Constructor called " +name+" "+trainno)
        this.name=name
        this.trainno=trainno
        this.address=address
     
    }
    preview(){
        alert(this.name+": Form for train number: "+this.trainno+"and your address is "+this.address)
    }

    submit(){
        alert(this.name+": Form submitted for train number: "+this.trainno)
    }

    cancel(){
        alert(this.name+": Form cancelled: "+this.trainno)
        this.trainno=0
    }
}

let vaishnaviForm= new RailwayForm("Vaishnavi",12571,"Birdpur NO.9,Siddharthnagar,UP-272202")
vaishnaviForm.preview()
vaishnaviForm.submit()
vaishnaviForm.cancel()
vaishnaviForm.preview()